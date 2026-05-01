import {useState, useRef} from "react"



export default function AddIng(){
    const [ingList, setIngList] = useState([])
    const ingInput = useRef()

    const ingredientListItems = ingList.map((ing,index) => <li key={index}>{ing}</li>)

    function addIngredient(formData){
        const ingToAdd = formData.get("ingredient")
        
        if(ingToAdd === "") return
        setIngList(list => [...list,ingToAdd])
    }

    return (
        <main className="main-content">
        <form className="add-ingredient-form" action={addIngredient}>
            <input 
                id="ing-input"
                className="text-input"
                name="ingredient"
                ref={ingInput}
                type="text" 
                placeholder="e.g. oregano"
                aria-label="Add Ingredient"
            ></input>
            <button className="button-input" name="submit"
                // onClick={addIngredient}
            >+ Add Ingredient</button>
        </form>
        <section className="ing-list">
        <h1>Ingredients</h1>
        <ul>
        {ingredientListItems}
        </ul>
        </section>
        </main>
    )
}