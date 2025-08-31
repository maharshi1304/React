import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


// import { Card } from './Components/Cards'
// function App() {
//      const users = [
//   {
//     "id": 1,
//     "name": "Aarav Mehta",
//     "age": 28,
//     "email": "aarav.mehta@example.com",
//     "isActive": true,
//     "joinDate": "2023-07-15"
//   },
//   {
//     "id": 2,
//     "name": "Isha Verma",
//     "age": 24,
//     "email": "isha.verma@example.com",
//     "isActive": false,
//     "joinDate": "2022-11-03"
//   },
//   {
//     "id": 3,
//     "name": "Rohan Kapoor",
//     "age": 32,
//     "email": "rohan.kapoor@example.com",
//     "isActive": true,
//     "joinDate": "2024-02-18"
//   },
//   {
//     "id": 4,
//     "name": "Neha Sharma",
//     "age": 29,
//     "email": "neha.sharma@example.com",
//     "isActive": false,
//     "joinDate": "2021-09-22"
//   },
//   {
//     "id": 5,
//     "name": "Aditya Singh",
//     "age": 35,
//     "email": "aditya.singh@example.com",
//     "isActive": true,
//     "joinDate": "2020-05-10"
//   }
// ] 
//   return(
//     <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr" , gap:"10px"}}>
//       {users.map((item) =>{
          
//         return <Card name={item.name} age={item.age} email={item.email} isActive={item.isActive} joinDate={item.joinDate}/>

//       })}
       
//     </div>
//   )
  
// }



// import { Card } from "./Components/Product.jsx";

// function App() {
//   const products = [
//     {
//       id: 1,
//       name: "Wireless Headphones",
//       description: "Noise-cancelling over-ear headphones with 30-hour battery life.",
//       price: 149.99,
//       category: "Electronics",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//     {
//       id: 2,
//       name: "Smartwatch",
//       description: "Fitness tracking smartwatch with heart rate monitor.",
//       price: 199.99,
//       category: "Wearables",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//     {
//       id: 3,
//       name: "Gaming Keyboard",
//       description: "Mechanical RGB keyboard with customizable keys.",
//       price: 89.99,
//       category: "Gaming",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//     {
//       id: 4,
//       name: "4K Monitor",
//       description: "27-inch ultra HD monitor with HDR and 144Hz refresh rate.",
//       price: 349.99,
//       category: "Electronics",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//     {
//       id: 5,
//       name: "Bluetooth Speaker",
//       description: "Portable waterproof speaker with powerful bass.",
//       price: 59.99,
//       category: "Audio",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//     {
//       id: 6,
//       name: "Running Shoes",
//       description: "Lightweight running shoes with breathable fabric.",
//       price: 99.99,
//       category: "Footwear",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//     {
//       id: 7,
//       name: "Backpack",
//       description: "Durable laptop backpack with USB charging port.",
//       price: 69.99,
//       category: "Accessories",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//     {
//       id: 8,
//       name: "Smartphone",
//       description: "Latest smartphone with triple-lens camera and OLED display.",
//       price: 799.99,
//       category: "Electronics",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//     {
//       id: 9,
//       name: "Coffee Maker",
//       description: "Automatic espresso machine with milk frother.",
//       price: 129.99,
//       category: "Home Appliances",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//     {
//       id: 10,
//       name: "Office Chair",
//       description: "Ergonomic office chair with lumbar support and adjustable height.",
//       price: 249.99,
//       category: "Furniture",
//       image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-100 p-10">
//       <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
//         Welcome to My Product Store
//       </h1>
//       <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 place-items-center">
//         {products.map((item) => (
//           <Card
//             key={item.id}
//             name={item.name}
//             desc={item.description}
//             cat={item.category}
//             img={item.image}
//             price={item.price}
//           />
          
//         ))}
//       </div>
//     </div>
//   );
// }

import { Navbar } from './Components/PageLayout'
import {UsersCard, ProductsData, BlogsData, EventsData, MoviesData} from "./Components/PageLayout.jsx"
function App ()
{
  const users = [
             
                  { "id": 1, "name": "Alice Johnson", "age": 28, "email": "alice@example.com" },
                  { "id": 2, "name": "Bob Smith", "age": 34, "email": "bob@example.com" },
                  { "id": 3, "name": "Charlie Adams", "age": 25, "email": "charlie@example.com" },
                  { "id": 4, "name": "Diana Green", "age": 30, "email": "diana@example.com" },
                  { "id": 5, "name": "Ethan Brown", "age": 22, "email": "ethan@example.com" }
                ]

  const Products = [
                    { "id": 101, "name": "Laptop", "price": 899.99, "inStock": true },
                    { "id": 102, "name": "Smartphone", "price": 499.49, "inStock": true },
                    { "id": 103, "name": "Keyboard", "price": 29.99, "inStock": false },
                    { "id": 104, "name": "Mouse", "price": 19.99, "inStock": true },
                    { "id": 105, "name": "Monitor", "price": 159.99, "inStock": true }
                   ]

  const Blogs  = [
                 { "id": 201, "title": "How to Learn JavaScript", "author": "Alice", "likes": 120 },
                 { "id": 202, "title": "Top 10 CSS Tricks", "author": "Bob", "likes": 90 },
                 { "id": 203, "title": "Understanding React Hooks", "author": "Charlie", "likes": 150 },
                 { "id": 204, "title": "Node.js Performance Tips", "author": "Diana", "likes": 75 },
                 { "id": 205, "title": "MongoDB Best Practices", "author": "Ethan", "likes": 60 }
                ]


  const Events = [
                  { "id": 301, "name": "Tech Conference 2025", "date": "2025-09-10", "location": "San Francisco" },
                  { "id": 302, "name": "Startup Meetup", "date": "2025-09-15", "location": "New York" },
                  { "id": 303, "name": "AI Workshop", "date": "2025-09-20", "location": "London" },
                  { "id": 304, "name": "Hackathon", "date": "2025-09-25", "location": "Berlin" },
                  { "id": 305, "name": "Product Launch", "date": "2025-09-30", "location": "Tokyo" }
                ]

  const Movies = [
                  { "id": 401, "title": "Inception", "genre": "Sci-Fi", "rating": 8.8 },
                  { "id": 402, "title": "Interstellar", "genre": "Sci-Fi", "rating": 8.6 },
                  { "id": 403, "title": "The Dark Knight", "genre": "Action", "rating": 9.0 },
                  { "id": 404, "title": "The Prestige", "genre": "Drama", "rating": 8.5 },
                  { "id": 405, "title": "Memento", "genre": "Thriller", "rating": 8.4 },
                ]
  
    return(
         <div>
            <Navbar/>

             <h3 className="text-xl pl-4 pt-3 font-bold mb-1">For Users</h3>
             <div className="bg-gray-100 min-h-30 grid grid-cols-5 gap-6 pl-2">
              {users.map((item) =>{
                return <UsersCard key={item.id} name={item.name} age={item.age} email={item.email} />
              })}
             
            </div>

             <h3 className="text-xl pl-4 pt-3 font-bold mb-1">For Products</h3>
              <div className="bg-gray-100 min-h-30 grid grid-cols-5 gap-6 pl-2">
      
               {Products.map((item) => {
                  return <ProductsData key={item.id} name={item.name} price={item.price} inStock={item.inStock} />
               })}
            </div>

            <h3 className="text-xl pl-4 pt-3 font-bold mb-1">For Blogs</h3>
            <div className="bg-gray-100 min-h-30 grid grid-cols-5 gap-6 pl-2">
              {Blogs.map((item) => {
                return <BlogsData key={item.id} title={item.title} author={item.author} likes={item.likes}/>
              })}
            </div>

             
            <h3 className='text-xl pl-4 pt-3 font-bold mb-1'>For Events</h3>
            <div className=' bg-gray-100 min-h-30 grid grid-cols-5 gap-6 pl-2'>
               {Events.map((item) =>{
                 return <EventsData key={item.id} name={item.name} date={item.date} location={item.location}/>
               })}
            </div>

            <h3 className='text-xl pl-4 pt-3 font-bold mb-1'>For Movie</h3>
            <div className='bg-gray-100 min-h-30 grid grid-cols-5 gap-6 pl-2'>
              {Movies.map((item) =>{
                return <MoviesData key={item.key} title={item.title} genre={item.title} rating={item.rating}/>
              })}
            </div>
         </div>



    )
}
export default App 
