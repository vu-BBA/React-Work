import {useState} from 'react';
import lessonsData from "./reactWrok.json";
export function ReactLesson(){
  const para="ReactJS is a component-based JavaScript library used to build dynamic and interactive user interfaces. It simplifies the creation of single-page applications (SPAs) with a focus on performance and maintainability."
  const [topic, setTopic]= useState(para)
  const [heading, setHeading]= useState(" React Js Basics")

const handleLessonClick=(lesson)=>{
  setHeading(lesson.title);
  setTopic(lesson.para);
}
  return(
    <>
    <div className="reactWork">
    <h1>Learn About React</h1>
    <h2>{heading}</h2>
    <p>{topic}</p>
      {lessonsData.map((leson, index) => (
        <button key={index} className="btn" onClick={() => handleLessonClick(leson)}>
          {leson.title}
        </button>
      ))}
    </div>
    </>
  )
}