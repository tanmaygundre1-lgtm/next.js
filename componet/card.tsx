
type CardProps={
 title:string;
 discription:string;
}
export default function Card({title,discription}:CardProps){
  return(
    <div>
      <p>hello word</p>
      <p>
        title:-{title}
      </p>
      <p>
        discription:- {discription};
      </p>
    </div>
  )
}