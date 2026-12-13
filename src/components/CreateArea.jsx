export function CreateArea() {
    const [nota, setNota ] = useState({
        title: "",
        content: ""
    })

    function handleChangeNote(event) {
        
        
        
    }


    return (
        <div>
            <form>
                <input 
                    type="text" 
                    name="title"
                    placeholder="Title"
                    
                />
                <textarea 
                    name="content" 
                    placeholder="Take a note..."
                    rows="3"
                />

                <button>Add</button>
            </form>
        </div>
    )
}

rows="3"