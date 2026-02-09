import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {  Button, Stack } from "@mui/material";
import Box from "@mui/material/Box";
import React from "react";
import { useHistory } from "react-router-dom";
import "./Header.css";

const Header = ({ hasHiddenAuthButtons , children }) => {
  const history = useHistory();
  // const [isLoggedIn, setIsLoggedIn] = useState(false);


  
    return (
      <Box className="header">
        <Box className="header-title">
            <img src="logo_light.svg" alt="QKart-icon"></img>
        
        </Box>
        {children}
        { (localStorage.getItem("token")) ? <Stack direction="row" gap={1} alignItems="center">
        <img name="/crio.do/i" src="avatar.png" alt="crio.do"></img>
        <p name="/crio.do/i">{localStorage.getItem("username")}</p>
        <Button name="/logout/i" onClick={()=> {
          localStorage.clear();
          window.location.reload()
        }}>Logout</Button>
        </Stack> :
        hasHiddenAuthButtons ? <Button
          className="explore-button"
          startIcon={<ArrowBackIcon />}
          variant="text"
          onClick={()=>{
            history.push('/');
          }}
        >
          Back to explore
        </Button> :
        <Stack direction="row" gap={1}>
        <Button onClick={()=> history.push("/login")}>Login</Button>
        <Button variant="contained" onClick={()=> history.push("/register")}>Register</Button>
        </Stack> }
      </Box>
    );
};

export default Header;
