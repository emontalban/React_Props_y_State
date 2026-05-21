import React from "react";

export const JournalEntry = props =>{
    return(
        <article className="journal-entry">
            <img className="journal-entry__image" src={props.imagen} alt="imagenes"></img>
            <div className="journal-entry__content">
                <span className="journal-entry__status">{props.status}</span>
                <h2>{props.title}</h2>
                <p>{props.content}</p>
                <p className="journal-entry__author">{props.author}</p>
                <p className="journal-entry__category">{props.category}</p>
            </div>
        </article>
    )
}