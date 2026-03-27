function Products(){

const products=[
{ id:1,name:"Laptop",price:50000 },
{ id:2,name:"Phone",price:20000 },
{ id:3,name:"Headphones",price:3000 }
]

return(

<div className="page">

<h1>Products</h1>

<div className="product-container">

{products.map(p=>(
<div key={p.id} className="product-card">

<h3>{p.name}</h3>

<p>₹{p.price}</p>

<button>Add to Cart</button>

</div>
))}

</div>

</div>

)

}

export default Products