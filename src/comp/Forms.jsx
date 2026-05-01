import { useState } from "react"

export default function Forms() {

    function signUp(formData) {
        const email = formData.get("email")
        const password = formData.get("password")
        const employmentStatus = formData.get("employmentStatus")
        const dietaryRestrictions = formData.getAll("dietaryRestrictions")
        const favColor = formData.get("favColor")
        //console.log(dietaryRestrictions)
        alert(favColor)
    }


    return (
        <main className="signup-main">
            <h1>Sign Up</h1>
            <form action={signUp}>
                <label htmlFor="email">Email: </label>
                <input id="email" type="email" name="email" defaultValue="john@doe.com" />
                <br />
                <label htmlFor="password">Password: </label>
                <input id="password" type="password" name="password" defaultValue="password123"></input>
                <br />
                <label htmlFor="description" draggable="false">Description: </label>
                <textarea id="description" name="description" defaultValue="This is where a description would go."></textarea>
                <br />
                <fieldset>
                    <legend>Employment Status</legend>
                    <label>
                        <input type="radio" name="employmentStatus" value="Unemployed" defaultChecked={true}></input>
                        Unemployed
                    </label>
                    <label>
                        <input type="radio" name="employmentStatus" value="Part-time"></input>
                        Part-time
                    </label>
                    <label>
                        <input type="radio" name="employmentStatus" value="Full-time"></input>
                        Full-time
                    </label>
                </fieldset>
                <br />
                <fieldset>
                    <legend>Dietary Restrictions</legend>
                    <label>
                        <input type="checkbox" name="dietaryRestrictions" value="Kosher" defaultChecked={true}></input>
                        Kosher
                    </label>
                    <label>
                        <input type="checkbox" name="dietaryRestrictions" value="Vegan"></input>
                        Vegan
                    </label>
                    <label>
                        <input type="checkbox" name="dietaryRestrictions" value="Gluten-Free"></input>
                        Gluten-Free
                    </label>
                </fieldset>
                <label htmlFor="favColor">What is your favorite color?</label>
                <select id="favColor" name="favColor" defaultValue="" required>
                    <option value="" disabled>-- Choose a color --</option>
                    <option value="red">Red</option>
                    <option value="orange">Orange</option>
                    <option value="tellow">Yellow</option>
                    <option value="green">Green</option>
                    <option value="blue">Blue</option>
                    <option value="indigo">Indigo</option>
                    <option value="violet">Violet</option>
                </select>

                <button>Submit</button>
            </form>
        </main>
    )
}


/*
<label htmlFor="first-name">First Name: </label>
            <input type="text" id="first-name" name="firstName"></input>
            <br />
            <label htmlFor="last-name">Last Name: </label>
            <input type="text" id="last-name" name="lastName"></input>
            <br />
            <input type="submit" value="Submit" />
*/