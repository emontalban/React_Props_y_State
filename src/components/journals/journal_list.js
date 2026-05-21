import React, { Component } from 'react';
import { JournalEntry } from './journal_entry'

const rawJournalData = [
  {
    id: 1,
    title: "Getting Started With React",
    content:
      "React makes it easier to build interactive user interfaces using components.",
    status: "published",
    author: "John Doe",
    category: "React",
    featuredImage:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee"
 
  },
  {
    id: 2,
    title: "Understanding State In React",
    content:
      "State allows components to manage and update dynamic data.",
    status: "draft",
    author: "Sarah Smith",
    category: "React",
    featuredImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c"

  },
  {
    id: 3,
    title: "Why JavaScript ES6 Changed Everything",
    content:
      "ES6 introduced modern syntax such as arrow functions, classes, and destructuring.",
    status: "published",
    author: "Michael Brown",
    category: "JavaScript",
    featuredImage:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
 
  },
  {
    id: 4,
    title: "Building Responsive Layouts",
    content:
      "Responsive design ensures your applications work across all devices.",
    status: "published",
    author: "Emily Johnson",
    category: "CSS",
    featuredImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
  }
];

export default class JournalList extends Component {
    constructor(props){
        super();

        this.state = {
            journalData : rawJournalData,
            isOpen : true
        };
    }
        
     clearEntries = () =>{
         this.setState({journalData: [],  isOpen: false});
     };
     showEntries = () =>{
         this.setState({journalData: rawJournalData,  isOpen: true});
     };
     toggleEntries = () =>{
         if(this.state.isOpen){
             this.setState({journalData: [],  isOpen: false});
         }else{
             this.setState({journalData: rawJournalData,  isOpen: true});
         }
     };

  render() {

    const journalEntries = this.state.journalData.map(element =>{
        return (
             <div className="journal-list__item" key={element.id}>
               
                <JournalEntry title={element.title} content={element.content} imagen={element.featuredImage} status={element.status} author ={element.author} category = {element.category}/>


            </div>
        )
    })
    return (
       <div className="journal-list">
        <h1 className="journal-list__heading">{this.props.heading}</h1>
        <div className="journal-list__entries">{journalEntries}</div>
        <div className="journal-list__actions">
          <button onClick={this.clearEntries}>Clear Journal Entries</button>
          <button onClick={this.showEntries}>Show all Journal Entries</button>
          <button onClick={this.toggleEntries}>Toggle Status</button>
        </div>
      </div>
    );
  }
}