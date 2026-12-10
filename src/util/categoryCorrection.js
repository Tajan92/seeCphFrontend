function categoryCorrection(category) {
    const fixedCategory = category.replace("_"," ");
    return fixedCategory.replace("_", " ");
}

export default categoryCorrection;