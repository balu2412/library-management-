function SearchBar({

search,
setSearch

}){

return(

<input

placeholder="Search Book..."

value={search}

onChange={(e)=>
setSearch(
e.target.value
)
}

/>

)

}

export default SearchBar