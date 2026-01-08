import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Container, Box, TextField, Typography, Button, CircularProgress } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import axios from "axios";
import { set } from "mongoose";

function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedReply, setGeneratedReply] = useState("");

  const handleSubmit = async () => {
    // Handle form submission logic here
    setLoading(true);
    try{
      const response = await axios.post("http://localhost:8080/api/email/generate", {
        emailContent,
        tone
      });
      setGeneratedReply(typeof response.data === "string" ? response.data : JSON.stringify(response.data));
      //setLoading(false);
    }
    catch(err){
      console.error("Error generating reply:", err);
    }
    finally{
      setLoading(false);
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Email Reply Generator
      </Typography>
      <Box sx={{ mx: 3 }}>
        <TextField
          fullWidth
          label="Original Email Content"
          multiline
          rows={6}
          variant="outlined"
          value={emailContent || ""}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{mb:2}}
        />

        <FormControl fullWidth sx={{mb:2}}>
          <InputLabel>Tone (Optional)</InputLabel>
          <Select
            value={tone || ""}
            label="Tone (Optional)"
            onChange={(e) => setTone(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="professional">Professional</MenuItem>
            <MenuItem value="casual">Casual</MenuItem>
          </Select>
        </FormControl>

        <Button variant="contained" 
        onClick={handleSubmit}
        disabled={!emailContent || loading} color="primary" sx={{mb:2}}>
          {loading ? <CircularProgress size={24} color="inherit" /> : "Generate Reply"}
        </Button>
      </Box>

       <Box sx={{ mx: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          value={generatedReply || ""}
          inputProps={{readonly:true}}
          sx={{mb:2}}
        />

        <Button 
        variant="outlined"
        onClick={() => navigator.clipboard.writeText(generatedReply)}>
          Copy to Clipboard
        </Button>
        </Box>
    </Container>
  );
}

export default App;
