import { Link, useParams } from "react-router-dom"
import Input from "../components/Input"
import Button from "../components/Button"
import { useEffect, useState } from "react"
import { useItemStore } from "../store/useItemStore"
import "./ItemDetails.css"
import { api } from "../api/api"
import { useUserStore } from "../store/useUserStore"

const ItemDetail = () => {
    const { id } = useParams()
    const {session} = useUserStore()
    const [item, setitem] = useState(undefined)
    const { items, getItems } = useItemStore()
   
    useEffect(() => {
        const fetch = async () => {
            await getItems()
        }
        fetch()
    }, [])

    useEffect(() => {
        items && setitem(items.find((item) => item.id == id))
    }, [items])

    if (!item) return <></>

// СДЕЛАТЬ ФУНКЦИЮ УДАЛЕНИЯ!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
,.

    const handleBid = (e) => {
        e.preventDefault()
        api.createBid({id: id, amount: e.target.bidInput.value})
    }
    
    return (
        <div className="container">

            <Link to={"/"} className="back-link">← Вернуться к списку товаров</Link>

            <div className="item-detail">
                <div className="item-header">
                    <div>
                         <img src={item.imageUrl} className="item-image-large" />
                    </div>

                    <div className="item-info">
                        <span className="item-status">{item.status}</span>
                            
                        <h1 className="item-title-large">{item.title}</h1>
                            
                        <div className="item-seller-info">
                            <div className="seller-avatar">TS</div>
                            <div className="seller-details">
                                <div className="seller-name">{item.username}</div>
                                <div className="seller-date">{item.createdAt}</div>
                            </div>
                        </div>

                        <div className="item-description-full">
                            {item.description}
                        </div>

                        <div className="price-section">
                            <div className="starting-price">Начальная цена:</div>
                            <div className="current-price">{item.price}</div>
                            <div className="highest-bid">Текущая ставка: {item.highestBid}</div>

                            <form className="bid-form" onSubmit={handleBid}>
                                <Input 
                                    type="number" 
                                    name="bidInput"
                                    className="bid-input" 
                                    placeholder="Введите вашу ставку "
                                    min={item.highestBid}
                                    step="100"
                                />
                                <Button type="submit" className="btn-bid">Сделать ставку</Button>
                            </form>
                        </div>

                        { session?.user && session.user.id == item.userId && item.bidCount == 0 && <button onClick="handleDelete" class="btn-delete">Удалить товар</button>}

                    </div>
                </div>

                
            </div>
            

   
        </div>
    )
}

export default ItemDetail