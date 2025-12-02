
import { api } from "../api/api"
import { useUserStore } from "../store/useUserStore"
import { useItemStore } from "../store/useItemStore"
import { useNavigate } from "react-router-dom"
import "../pages/ItemsList.css"

const ItemCard = ({ status, title, description,price,bidCount,username,highestBid,imageUrl, id }) => {
    const { session } = useUserStore()
    const { getItems } = useItemStore()
    const navigate = useNavigate()

    
    
    const handleDetails = () => {
        navigate(`/item-detail/${id}`)
    

    }
    return (
        <div className="item-card" onClick={handleDetails}>
            <img src={imageUrl} className="item-image"/>
            <div className="item-content" >
            <span className="status-badge status-active">{status}</span>
                <h3 className="item-title" >{title}</h3>
                <p className="item-description">{description}</p>
                <div className="item-footer">
                    <div>
                        <div className="item-price">{price}</div>
                        <div className="bid-info">
                            {highestBid}
                            <span className="bid-count">{bidCount}</span>
                        </div>
                    </div>
                    <div className="item-meta">
                        <span className="item-seller">Продавец: {username}</span>
                    </div>
                </div>
            </div>
            </div>
       
    )
}

export default ItemCard
