import { use } from "react"
import Friend from "./Friend"

export default function Friends({friendsPromise}){
    const friends =use(friendsPromise)
    return(
        <div className="bondhu">
            <h3>friends :{friends.length} </h3>
            {
                friends.map (friend => <Friend key={friend.id} friend ={friend}></Friend> )
            }
        </div>
    )
}