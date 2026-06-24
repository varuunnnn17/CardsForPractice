import { cardsdata } from "./cardsdata"
import './cards.css'
const Cards =() =>{
    // console.log(cardsdata)
return(
    <> 
    <div className="cards">
        <h1>Cards</h1>
        <div className="container">
            {
                cardsdata.map((elem) =>{
                    let{ id,title,desc,imageurl}=elem
                    return(
                        <> 
                        <div className="card">
                            <div className="id">{id}</div>
                            <img src={imageurl} alt="" />
                            <div className="title"> {title}</div>
                            <div className="desc">{desc}</div>
                           
                        </div>
                        </>
                    )
                }
            )}
        </div>


    </div>
    
    </>
)


}
export default Cards 