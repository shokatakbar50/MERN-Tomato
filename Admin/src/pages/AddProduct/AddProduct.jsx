import React, { useState } from "react";
import "./AddProduct.css";
import { assets } from "../../admin_assets/assets";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddProduct = () => {
  const [imagePreview, setImagePreview] = useState(null);
  const [base64Image, setBase64Image] = useState("");

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setBase64Image(reader.result); // base64 string
        setImagePreview(URL.createObjectURL(file)); // for preview
      };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();    

    try {
      const response = await axios.post("http://localhost:5000/api/food/add", {
        image: base64Image,
        name: e.target.productName.value,
        description: e.target.productDescription.value,
        category: e.target.productCategory.value,
        price: e.target.productPrice.value,
      });

      if (response.data.success) {
        toast.success("Data saved successfully!");
        // e.target.reset();
        // setImagePreview(null);
        // setBase64Image("");
      } else {
        toast.error("Failed to save data");
      }
    } catch (error) {
      console.error("Error:", error.message);
      toast.error("Something went wrong");
    }
  };

  return (
    <div>
      <div className="add">
        <form className="flex-col" onSubmit={handleSubmit}>
          <div className="add-image-upload">
            <p>Upload Image</p>
            <label htmlFor="image">
              <img
                src={imagePreview || assets.upload_area}
                alt=""
                style={{ cursor: "pointer" }}
                className="img"
              />
              <input
                type="file"
                name="image"
                id="image"
                hidden
                accept="image/*"
                required
                onChange={handleImageChange}
              />
            </label>
          </div>
          <div className="product-name">
            <p>Product-Name</p>
            <input type="text" name="productName" placeholder="Product Name Here" required />
          </div>
          <div className="product-description">
            <p>Product-Description</p>
            <textarea name="productDescription" placeholder="Product Description Here" rows="10" required />
          </div>
          <div className="flex-row">
            <div className="product-category">
              <p>Product-Category</p>
              <select name="productCategory" required>
                <option value="Salad">Salad</option>
                <option value="Rolls">Rolls</option>
                <option value="Deserts">Deserts</option>
                <option value="Sandwich">Sandwich</option>
                <option value="Cake">Cake</option>
                <option value="Pure Veg">Pure Veg</option>
                <option value="Pasta">Pasta</option>
                <option value="Noodles">Noodles</option>
              </select>
            </div>
            <div className="product-price">
              <p>Product-Price</p>
              <input type="number" name="productPrice" placeholder="Product Price Here" required />
            </div>
          </div>
          <button type="submit">ADD</button>
        </form>
      </div>
      <ToastContainer position="top-right" draggable pauseOnHover autoClose={5000} newestOnTop={true} />
    </div>
  );
};

export default AddProduct;
