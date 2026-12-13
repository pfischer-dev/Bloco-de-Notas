import { Header } from "./components/Header";
import { Note } from "./components/Note"
import { Footer } from "./components/Footer";
import { notes } from "./notes.js";
import { CreateArea } from "./components/CreateArea.jsx";

export function App() {
  return (
    <div>
      <Header />
      <CreateArea />
      <Note key={1} title="Title" content="content" /> 
      <Footer />
    </div>
  )
}
