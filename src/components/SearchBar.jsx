import { useState, useEffect, useRef } from "react"
import { Dropdown, Spinner } from "react-bootstrap"
import { NavLink, useNavigate } from "react-router"
import { useTranslation } from "react-i18next"
import { ShopService } from "../Services/Shopservice"
import { FiSearch } from "react-icons/fi"

const waitTime = 400
const maxSuggestions = 5

const SearchBar = ({ isPhone }) => {
    const { t } = useTranslation()
    const navigate = useNavigate()

    const [searchText, setSearchText] = useState("")
    const [categories, setCategories] = useState([])
    const [selectedCategory, setSelectedCategory] = useState(null)
    const [categoriesLoading, setCategoriesLoading] = useState(false)
    const [categoriesError, setCategoriesError] = useState(false)

    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [showDropdown, setShowDropdown] = useState(false)

    const boxRef = useRef(null)

    useEffect(() => {
        let isMounted = true

        const loadCategories = async () => {
            setCategoriesLoading(true)
            setCategoriesError(false)

            try {
                let allCategories = []
                let page = 1
                let lastPage = 1

                const firstData = await ShopService.GetCategoriesService({ page: 1 })
                if (!isMounted) return

                allCategories = [...firstData.data]
                lastPage = firstData.meta.last_page || 1
                page = 2

                while (page <= lastPage) {
                    const data = await ShopService.GetCategoriesService({ page: page })
                    if (!isMounted) return
                    allCategories = [...allCategories, ...data.data]
                    page = page + 1
                }

                setCategories(allCategories.filter((category) => category.name))
            } catch (err) {
                console.log("Error loading categories:", err)
                if (isMounted) setCategoriesError(true)
            } finally {
                if (isMounted) setCategoriesLoading(false)
            }
        }

        loadCategories()

        return () => {
            isMounted = false
        }
    }, [])

    useEffect(() => {
        const text = searchText.trim()

        if (text === "") {
            setResults([])
            setLoading(false)
            setError(false)
            setShowDropdown(false)
            return
        }

        setShowDropdown(true)
        setLoading(true)
        setError(false)

        let ignoreThisAnswer = false

        const timer = setTimeout(async () => {
            try {
                const data = await ShopService.GetProductsService({
                    search: text,
                    category_id: selectedCategory ? selectedCategory.id : ""
                })

                if (ignoreThisAnswer) return

                setResults((data.data || []).filter((item) => item).slice(0, maxSuggestions))
            } catch (err) {
                console.log("Error searching products:", err)
                if (ignoreThisAnswer) return

                setResults([])
                setError(true)
            } finally {
                if (!ignoreThisAnswer) setLoading(false)
            }
        }, waitTime)

        return () => {
            clearTimeout(timer)
            ignoreThisAnswer = true
        }
    }, [searchText, selectedCategory])

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (boxRef.current && !boxRef.current.contains(e.target)) {
                setShowDropdown(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const handleFocus = () => {
        if (searchText.trim() !== "") {
            setShowDropdown(true)
        }
    }

    const handleSubmit = () => {
        const text = searchText.trim()

        if (text === "") {
            return
        }

        setShowDropdown(false)
        navigate(`/shop?search=${encodeURIComponent(text)}`)
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSubmit()
            return
        }

        if (e.key === "Escape") {
            setShowDropdown(false)
        }
    }

    let suggestionsContent = <></>

    if (loading) {
        suggestionsContent = (
            <div className="p-3 text-center text-muted">
                <Spinner animation="border" size="sm" className="me-2" />
                Searching...
            </div>
        )
    } else if (error) {
        suggestionsContent = (
            <div className="p-3 text-center text-muted">
                Something went wrong. Please try again.
            </div>
        )
    } else if (results.length === 0) {
        suggestionsContent = (
            <div className="p-3 text-center text-muted">
                No products found
            </div>
        )
    } else {
        suggestionsContent = <>{results.map((item) => (
            <NavLink
                key={item.id}
                to={`/product/${item.id}`}
                className="dropdown-item d-flex align-items-center gap-3 py-2 pink-hover"
                onClick={() => setShowDropdown(false)}
            >
                {
                    item.image
                        ? <img
                            src={item.image}
                            alt={item.name}
                            className="rounded"
                            style={{ width: "40px", height: "40px", objectFit: "cover", flexShrink: 0 }}
                        />
                        : <div className="rounded bg-body-tertiary" style={{ width: "40px", height: "40px", flexShrink: 0 }}></div>
                }
                <div style={{ minWidth: 0 }}>
                    <div className="text-truncate">{item.name}</div>
                    <small className="text-muted">${item.price}</small>
                </div>
            </NavLink>
        ))}
            <button
                type="button"
                className="dropdown-item text-center py-2 fw-bold"
                style={{ color: "var(--pink-color)" }}
                onClick={handleSubmit}
            >
                See all results
            </button>
        </>
    }

    const suggestions = showDropdown
        ? <div
            className="position-absolute top-100 start-0 end-0 mt-1 bg-body border rounded shadow-sm"
            style={{ zIndex: 1050, maxHeight: "350px", overflowY: "auto" }}
        >
            {suggestionsContent}
        </div>
        : <></>

    if (isPhone) {
        const chipStyle = (isChosen) => ({
            border: "1px solid var(--pink-color)",
            backgroundColor: isChosen ? "var(--pink-color)" : "var(--bs-body-bg)",
            color: isChosen ? "#fff" : "var(--pink-color)"
        })

        return (
            <>
                <div ref={boxRef} className="position-relative mt-3">
                    <div className="d-flex align-items-center gap-2 rounded border px-3" style={{ backgroundColor: "var(--light-color)" }}>
                        <FiSearch className="text-secondary" />
                        <input
                            type="text"
                            className="form-control border-0 bg-transparent px-0"
                            placeholder={t("search")}
                            style={{ boxShadow: "none" }}
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            onFocus={handleFocus}
                            onKeyDown={handleKeyDown}
                        />
                    </div>

                    {suggestions}
                </div>

                <div className="d-flex gap-2 overflow-auto mt-3 pb-1">
                    <button
                        type="button"
                        className="btn btn-sm text-nowrap"
                        style={chipStyle(selectedCategory === null)}
                        onClick={() => setSelectedCategory(null)}
                    >
                        {t("all_category")}
                    </button>

                    {categoriesLoading ? <small className="text-muted text-nowrap align-self-center">Loading...</small> : <></>}
                    {categoriesError ? <small className="text-muted text-nowrap align-self-center">Could not load categories</small> : <></>}
                    {!categoriesLoading && !categoriesError && categories.length === 0 ? <small className="text-muted text-nowrap align-self-center">No categories found</small> : <></>}

                    {
                        categories.map((category) => (
                            <button
                                key={category.id}
                                type="button"
                                className="btn btn-sm text-nowrap"
                                style={chipStyle(selectedCategory !== null && selectedCategory.id === category.id)}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category.name}
                            </button>
                        ))
                    }
                </div>
            </>
        )
    }

    return (
        <div ref={boxRef} className="position-relative">
            <div
                className="d-flex"
                style={{ border: "2px solid var(--pink-color)", borderRadius: "6px" }}
            >
                <input
                    type="text"
                    className="form-control border-0"
                    placeholder={t("search")}
                    style={{ boxShadow: "none", minWidth: 0 }}
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onFocus={handleFocus}
                    onKeyDown={handleKeyDown}
                />
                <Dropdown>
                    <Dropdown.Toggle
                        variant="soft"
                        className="border-0 px-3 d-flex align-items-center justify-content-between"
                        style={{
                            backgroundColor: "var(--pink-color)",
                            color: "#fff",
                            borderRadius: "0 4px 4px 0",
                            whiteSpace: "nowrap"
                        }}
                    >
                        {selectedCategory ? selectedCategory.name : t("all_category")}
                    </Dropdown.Toggle>

                    <Dropdown.Menu
                        className="shadow border-0 mt-1"
                        style={{ maxHeight: "300px", overflowY: "auto", width: "100%" }}
                    >
                        <Dropdown.Item onClick={() => setSelectedCategory(null)}>
                            {t("all_category")}
                        </Dropdown.Item>

                        {categoriesLoading ? <Dropdown.Item disabled>Loading...</Dropdown.Item> : <></>}
                        {categoriesError ? <Dropdown.Item disabled>Error loading categories</Dropdown.Item> : <></>}

                        {
                            categories.map((category) => (
                                <Dropdown.Item
                                    key={category.id}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category.name}
                                </Dropdown.Item>
                            ))
                        }
                    </Dropdown.Menu>
                </Dropdown>
            </div>

            {suggestions}
        </div>
    )
}

export default SearchBar