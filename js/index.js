var productNameInput = document.getElementById("ProductName");
var productPriceInput = document.getElementById("ProductPrice");
var productCategoryInput = document.getElementById("ProductCategory");
var productDescriptionInput = document.getElementById("ProductDescription");
var productImageInput = document.getElementById("ProductImage");
var defaultOptionElement = document.getElementById("defaultOption");
var containerElement = document.getElementById("containerElement");

// all products array
var productsList = [];

// restore products array
if(localStorage.getItem("productsList") != null)
{
    productsList = JSON.parse(localStorage.getItem("productsList"))
    display(productsList)
}

// add product function
function addProduct() {
    var product =
    {
        productName: productNameInput.value ,
        productPrice: productPriceInput.value ,
        productCategory: productCategoryInput.value ,
        productDescription: productDescriptionInput.value ,
        productImage: productImageInput.files[0].name
    }

    // add product object inside array
    productsList.push(product);

    // save array in local storage
    localStorage.setItem("productsList", JSON.stringify(productsList));

    // display products
    display(productsList);

    // reset product inputs
    resetAllInputs();

}

// reset all inputs
function resetAllInputs() {
    productNameInput.value = null;
    productPriceInput.value = null;
    defaultOptionElement.selected = true;
    productDescriptionInput.value = null;
    productImageInput.value = null;
}

// loop array of products
function display(targetList)
{
    var productsStr = ``;
    for(var i=0 ; i<targetList.length ; i++)
    {
        productsStr += `<div class="col">
                           <div class="item border shadow-sm p-2">
                               <div class="product-img-container mb-3">
                                 <img class="w-100 h-100 object-fit-contain" src="./images/${targetList[i].productImage}" alt="">
                               </div>  
                               <h3 class="fs-5">${targetList[i].productName}</h3>
                               <p class="text-secondary">${targetList[i].productDescription}</p>
                               <p><span class="fw-semibold">Category:</span>${targetList[i].productCategory}</p>
                               <div class="d-flex justify-content-between">
                                 <p class="fw-semibold">${targetList[i].productPrice} EGP</p>
                                 <div>
                                  <i onclick="deleteProduct(${i})" class="fa-solid fa-trash-can fs-5 text-danger"></i>
                                  <i class="fa-solid fa-pen-to-square fs-5 text-success"></i>
                                 </div>
                               </div>
                           </div>
                        </div>`
    }

    containerElement.innerHTML = productsStr;

}

// delete elements
function deleteProduct(deletedIndex)
{
    productsList.splice(deletedIndex , 1)
    localStorage.setItem("productsList" , JSON.stringify(productsList))
    display(productsList)
}

// searchValue
function searchByProductName(searchValue)
{
    var filteredProductsList = []
    for(var i=0 ; i<productsList.length ; i++)
    {
        if(productsList[i].productName.toLowerCase().includes(searchValue.toLowerCase()))
        {
            filteredProductsList.push(productsList[i])
        }
    }
    display(filteredProductsList)
}