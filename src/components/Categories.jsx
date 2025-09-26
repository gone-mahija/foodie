import React from "react";

const Categories = () => {
  return (
    <div>
      <div className="categories">
        <h2>Categories</h2>
        <button className="category-button"></button>
      </div>
      <div className="categories-list">
        <img
          src="https://cdn.pixabay.com/photo/2023/02/05/16/45/green-cabbage-7769954_640.jpg"
          alt="vegan"
          width="90px"
          height="90px"
        ></img>
        <p>Vegan</p>

        <img
          src="https://static.vecteezy.com/system/resources/previews/047/644/251/non_2x/grilled-pork-chop-fresh-meat-icon-isolated-vector.jpg"
          alt="meat"
          width="90px"
          height="90px"
        ></img>
        <p>Meat</p>

        <img
          src="https://atchayapathrafoods.com/wp-content/uploads/2021/05/breakfast-food-delivery-services.jpg"
          alt="breakfast"
          width="90px"
          height="90px"
        ></img>
        <p>Breakfast</p>

        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/036/497/995/small_2x/ai-generated-scrumptious-tiramisu-dessert-on-transparent-background-png.png"
          alt="dessert"
          width="90px"
          height="90px"
        ></img>
        <p>Dessert</p>

        <img
          src="https://media.istockphoto.com/id/943483254/vector/fresh-tasty-grilled-roasted-chicken-turkey-legs-with-vegetables-sliced-potato-cucumber.jpg?s=612x612&w=0&k=20&c=qNYr2kI9cku2On18No0EsLO7-GYmCtaMbv2ZBKYzrfQ="
          alt="lunch"
          width="90px"
          height="90px"
        ></img>
        <p>Lunch</p>

        <img
          src="https://m.media-amazon.com/images/I/71w7ppkACUL.jpg"
          alt="chocolate"
          width="90px"
          height="90px"
        ></img>
        <p>Chocolate</p>
      </div>
    </div>
  );
};

export default Categories;
