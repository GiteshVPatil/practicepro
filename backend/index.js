import express from 'express';
const app = express();

app.get('/',(req,res)=>{
    res.send("Server is ready");
});
app.get('/api/jokes',(req,res)=>{
    const jokes = [
  {
    id: 1,
    type: "programming",
    joke: "Why do programmers prefer dark mode? Because light attracts bugs."
  },
  {
    id: 2,
    type: "programming",
    joke: "Why did the JavaScript developer go broke? Because he kept using console.log instead of saving money."
  },
  {
    id: 3,
    type: "general",
    joke: "Why don’t scientists trust atoms? Because they make up everything."
  },
  {
    id: 4,
    type: "tech",
    joke: "Why did the computer catch a cold? Because it forgot to close its Windows."
  },
  {
    id: 5,
    type: "programming",
    joke: "Why was the function feeling sad? Because it didn’t get called."
  }
];
res.send(jokes);
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server at http://localhost:${port}`);
});
