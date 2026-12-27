import { useState } from "react"
import { API_URL } from "./api.js"

const emptyBook = {
    title: "",
    author: "",
    publishedYear: "",
    genre: "",
    language: "",
    country: "",
    rating: "",
    summary: "",
    coverImageUrl: "",
}

const fields = [
    { name: "title", label: "Title", required: true },
    { name: "author", label: "Author", required: true },
    { name: "publishedYear", label: "Published Year", type: "number", required: true },
    { name: "genre", label: "Genre (separate with commas)" },
    { name: "language", label: "Language" },
    { name: "country", label: "Country" },
    { name: "rating", label: "Rating (0 to 10)", type: "number", min: 0, max: 10, step: "0.1" },
    { name: "summary", label: "Summary" },
    { name: "coverImageUrl", label: "Cover Image URL", type: "url" },
]

export default function BookForm() {
    const [book, setBook] = useState(emptyBook)
    const [message, setMessage] = useState("")
    const [saving, setSaving] = useState(false)

    function handleChange(event) {
        const { name, value } = event.target
        setBook((current) => ({ ...current, [name]: value }))
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage("")
        setSaving(true)

        const newBook = {
            ...book,
            publishedYear: Number(book.publishedYear),
            rating: book.rating === "" ? undefined : Number(book.rating),
            genre: book.genre.split(",").map((item) => item.trim()).filter(Boolean),
        }

        try {
            const response = await fetch(`${API_URL}/books`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newBook),
            })
            if (!response.ok) {
                const data = await response.json().catch(() => ({}))
                throw new Error(data.error || "Could not add the book.")
            }
            setBook(emptyBook)
            setMessage("Book added. Reload the page to see it in the list.")
        } catch (error) {
            setMessage(error.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            {fields.map(({ name, label, ...inputProps }) => (
                <p key={name}>
                    <label htmlFor={name}>{label}</label>
                    <br />
                    <input id={name} name={name} value={book[name]} onChange={handleChange} {...inputProps} />
                </p>
            ))}
            <button type="submit" disabled={saving}>Add Book</button>
            {message && <p>{message}</p>}
        </form>
    )
}
