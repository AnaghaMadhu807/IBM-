const getRecipes = (req, res) => {
    res.json({ message: "get all recipes" });
}
const getRecipe = (req, res) => {
    res.json({ message: "get a specific recipe" });
}
const addRecipe = (req, res) => {
    res.json({ message: "adding a recipe" });
}
const editRecipe = (req, res) => {
    res.json({ message: "editing a recipe" });
}
const deleteRecipe = (req, res) => {
    res.json({ message: "deleting a recipe" });
}

module.exports = {
    getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe
}