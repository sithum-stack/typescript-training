// ============================================
// TypeScript Training - Start Here!
// ============================================

console.log("🎉 Welcome to TypeScript Training!\n");
console.log("Your workspace is ready. Here's how to begin:\n");

console.log("📚 Learning Path:");
console.log("1. npm run ex1  - Basic Types");
console.log("2. npm run ex2  - Type Challenges (Fix errors!)");
console.log("3. npm run ex3  - Interfaces");
console.log("4. npm run ex5  - Functions");
console.log("5. npm run ex6  - Classes");
console.log("6. npm run ex8  - Generics");
console.log("7. npm run ex9  - Utility Types");
console.log("8. npm run project - Final Project\n");

console.log("💡 Tips for Kinesthetic Learners:");
console.log("- Type all examples yourself (don't copy-paste)");
console.log("- Break things intentionally to learn");
console.log("- Run code after every change");
console.log("- Complete all TODO sections");
console.log("- Build your own variations\n");

console.log("🚀 Start with: npm run ex1");
console.log("📖 Read: LEARNING_GUIDE.md for detailed instructions\n");

// Quick TypeScript Demo
interface LearningStyle {
  type: "visual" | "auditory" | "kinesthetic";
  strength: string;
}

const yourStyle: LearningStyle = {
  type: "kinesthetic",
  strength: "learning by doing"
};

console.log(`Your learning style: ${yourStyle.type}`);
console.log(`Your strength: ${yourStyle.strength}`);
console.log("\nLet's start coding! 💪");
