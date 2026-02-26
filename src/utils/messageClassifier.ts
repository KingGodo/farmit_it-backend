export const isGreeting = (text: string) => {
  const greetings = [
    "hi",
    "hello",
    "hey",
    "hie",
    "morning",
    "afternoon",
  ];

  return greetings.includes(
    text.toLowerCase()
  );
};

export const isHelpCommand = (text: string) => {
  return text.toLowerCase() === "help";
};