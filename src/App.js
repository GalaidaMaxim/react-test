import { useState, useRef } from "react";
import { Button, TextField, Box, Typography } from "@mui/material";
import { CustomStyle } from "./style";

function App() {
  const [name, setName] = useState("");
  const inputRef = useRef();

  const onClick = (event) => {
    setName(inputRef.current.value);
  };

  return (
    <div className="App">
      <Box sx={CustomStyle.container}>
        <Typography sx={CustomStyle.title}>
          {!name ? "Інтерактивне вітання" : `Вітання`}
        </Typography>
        <Typography style={CustomStyle.greeting}>
          {!name ? "Привіт, як тебе звати?" : `Вітаю, ${name} 👋`}
        </Typography>

        <TextField
          inputRef={inputRef}
          type="text"
          placeholder="Введіть ваше ім'я"
          sx={CustomStyle.input}
        />
        <Button fullWidth variant="contained" onClick={onClick}>
          Привітати
        </Button>
      </Box>
    </div>
  );
}

export default App;
