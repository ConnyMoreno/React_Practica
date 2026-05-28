import '../Css/Search.css';

function Search({ searchValue, setSearchValue }) {
    return (
        <input
            className="TodoSearch"
            placeholder="Ingresa el texto de tu tarea"
            value={searchValue}
            onChange={(event) => {
                setSearchValue(event.target.value);
            }}
        />
    );
}

export { Search };