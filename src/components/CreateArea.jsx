import { useState } from "react";

export function CreateArea(props) {
    const [nota, setNota ] = useState({
        title: "",
        content: ""
    })

    function handleChangeNote(event) {
        const { name, value } = event.target;
        setNota((prevNota) => {
            return {...prevNota,
            [name]: value
            }
        })     
    }
    function submitNota(event) {
        props.onAdd(nota);
        event.preventDefault();

        setNota({
            title: "",
            content: ""
        })
    }

    return (
        <div>
            <form>
                <input 
                    type="text" 
                    name="title"
                    placeholder="Title"
                    onChange={handleChangeNote}
                    value={nota.title}
                />
                <textarea 
                    name="content" 
                    placeholder="Take a note..."
                    rows={3}
                    onChange={handleChangeNote}
                    value={nota.content}
                />
                <button type="button" onClick={submitNota}>Add</button>
            </form>
        </div>
    )
}