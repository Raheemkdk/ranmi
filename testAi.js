require("dotenv").config();

const OpenAI = require("openai");

const client = new OpenAI();

async function testAI() {
  const response = await client.responses.create({
    model: "gpt-5-mini",
    input: "What is the difference between the Nigerian and American education systems?"
  });

  console.log(response.output_text);
}

testAI();