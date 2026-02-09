import { AddShoppingCartOutlined } from "@mui/icons-material";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Rating,
  Typography,
} from "@mui/material";
import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product, handleAddToCart }) => {

  // const dummyProduct = {
  // "name":"Tan Leatherette Weekender Duffle",
  // "category":"Fashion",
  // "cost":150,
  // "rating":4,
  // "image":"https://crio-directus-assets.s3.ap-south-1.amazonaws.com/ff071a1c-1099-48f9-9b03-f858ccc53832.png",
  // "_id":"PmInA797xJhMIPti"
  // };

  return (
      <Card className="card" sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt={product.name}
        height="140"
        image={product.image}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {product.name}
        </Typography>
        <Typography variant="h5" component="div">
          ${product.cost}
        </Typography>
        <Rating name="rating" value={product.rating} precision={0.1} readOnly />
      </CardContent>
      <CardActions className="card-actions" >
      <Button className="card-button" variant="contained" value={product['_id']} name='add to cart' onClick={handleAddToCart}>{<AddShoppingCartOutlined />}ADD TO CART</Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
