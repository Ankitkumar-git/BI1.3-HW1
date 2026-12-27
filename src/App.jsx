import { useEffect, useState } from "react"
import { API_URL } from "./api.js"
import BookForm from "./BookForm.jsx"

export default function App() {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState("")
    const [deletingId, setDeletingId] = useState(null)

    useEffect(() => {
        fetch(`${API_URL}/books`)
            .then((response) => {
                // the API answers 404 when there are no books
                if (response.status === 404) return []
                if (!response.ok) throw new Error("Could not load books.")
                return response.json()
            })
            .then(setBooks)
            .catch((error) => setMessage(error.message))
            .finally(() => setLoading(false))
    }, [])

    async function handleDelete(book) {
        setMessage("")
        setDeletingId(book._id)

        try {
            const response = await fetch(`${API_URL}/books/${book._id}`, { method: "DELETE" })
            if (!response.ok) {
                throw new Error("Could not delete the book.")
            }
            // remove it from the screen without reloading
            setBooks((current) => current.filter((item) => item._id !== book._id))
            setMessage(`"${book.title}" deleted successfully.`)
        } catch (error) {
            setMessage(error.message)
        } finally {
            setDeletingId(null)
        }
    }

    return (
        <main>
            <h1>Add New Book</h1>
            <BookForm />

            <h1>All Books</h1>
            {message && <p role="status">{message}</p>}
            {loading && <p>Loading...</p>}
            {!loading && books.length === 0 && <p>No books found.</p>}
            <ul>
                {books.map((book) => (
                    <li key={book._id}>
                        {book.title}{" "}
                        <button onClick={() => handleDelete(book)} disabled={deletingId === book._id}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </main>
    )
}
