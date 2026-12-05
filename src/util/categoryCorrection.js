function categoryCorrection(category) {
    category.replace("_"," ");
    return category.replace("_", " ");
}

export default categoryCorrection;