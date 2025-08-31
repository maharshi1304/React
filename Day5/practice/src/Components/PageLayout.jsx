export function Navbar()
{
   return (
    <div className="flex items-center justify-between bg-blue-600 text-white text-2xl px-6 py-4 shadow-md sticky top-0">
        <h3>Logo</h3>

        <div className=" mr-4 space-x-6">
            <a href="" target="_blank" className="hover:underline ">About</a>
            <a href="" target="_blank" className="hover:underline ">Contact Us</a>
            <a href="" target="_blank" className="hover:underline ">Help</a>
        </div>
    </div>
   )
}


export function UsersCard({id,name,age,email})
{
    return (
        <div className="border rounded-xl shadow-md pl-4 bg-white hover:shadow-lg transition w-64">
            <h1 className="text-lg font-semibold">{name}</h1>
            <p className="text-sm text-gray-600">{id}</p>
            <p className="text-sm text-gray-700">{age}</p>
            <p className="text-sm text-gray-500">{email}</p>
        </div>
    )
}


export function ProductsData({id,name,price,inStock})
{
    return(
        <div className="border rounded-xl shadow-md pl-4 bg-white hover:shadow-lg transition w-64">
            <h1 className="text-lg font-semibold">{name}</h1>
            <p className="text-sm text-gray-600"> id: {id}</p>
            <p className="text-sm text-gray-700"> price: ${price}</p>
            <p className={`text-sm font-medium ${inStock ? "text-green-600" : "text-red-600"}`}>
        {inStock ? "In Stock" : "Out of Stock"}</p>
        </div>
    )
}


export function BlogsData({id,title,author,likes})
{
    return (
        <div className="border rounded-xl shadow-md pl-4 bg-white hover:shadow-lg transition w-64">
            <h1 className="text-lg font-semibold">{title}</h1>
            <span className="text-sm text-gray-600">{id}</span>
            <p className="text-sm text-gray-700">by {author}</p>
            <span className="text-sm text-gray-600">👍{likes} likes </span>     
        </div>
    )
}


export function EventsData({id,name,date,location})
{
    return (
        <div className="border rounded-xl shadow-md pl-4 bg-pink hover:shadow-lg transition w-64">
            <h1 className="text-lg font-semibold">{name}</h1>
            <p className="text-sm text-gray-600">{id}</p>
            <span className="text-sm text-gray-700">📅{date}</span>
            <span className="text-sm text-gray-600">📍 {location}</span>
        </div>
    )
}


export function MoviesData({id,title,genre,rating})
{
    return (
        <div className="border rounded-xl shadow-md pl-4 bg-white hover:shadow-lg " >
            <h1 className="text-lg font-semibold">{title}</h1>
            <span className="text-sm text-gray-600">{id}</span>
            <span className="text-sm text-gray-700">🎬 {genre}</span>
            <span className="text-sm text-gray-600">⭐️ {rating}</span>
        </div>
    )
}