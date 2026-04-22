export default function AddIng(){
    return (
        <main className="main-content">
        <form className="add-ingredient-form">
            <input 
                className="text-input" 
                type="text" 
                placeholder="e.g. oregano"
                aria-label="Add Ingredient"    
            ></input>
            <button className="button-input">+ Add Ingredient</button>
        </form>
        </main>
    )
}