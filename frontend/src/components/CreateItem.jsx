import { useItemStore } from "../store/useItemStore"
import Input from "./Input"
import { api } from "../api/api"
import "./CreateItem.css"

const CreateItem = () => {
     const { getItems } = useItemStore()
    const handleSubmit = async (e) => {
        e.preventDefault()
        const item = { title: e.target.title.value,
            description: e.target.description.value,
            price: e.target.price.value,
            imageUrl: e.target.imageUrl.value
         }

        try {
            await api.sendItems(item)
            await getItems()
            e.target.reset()
        } catch (error) {
            console.error(error)
        }
    }



    return (
        <div classNameName="container">

        <div classNameName="page-header">
        <h1>Создать новый товар</h1>
    </div>

    <div classNameName="form-container">
        <form id="create-item-form" onSubmit={handleSubmit}>
            <div classNameName="form-group">
                <label classNameName="form-label">
                    Название товара <span classNameName="required">*</span>
                </label>
                <Input 
                    type="text" 
                    classNameName="form-input" 
                    name="title"
                    placeholder="Например: iPhone 14 Pro 256GB"
                    maxlength="100"
                    required
                />
                <div classNameName="char-counter">
                    <span classNameName="current">0</span> / 100
                </div>
            </div>

            <div classNameName="form-group">
                <label classNameName="form-label">
                    Описание <span classNameName="required">*</span>
                </label>
                <textarea 
                    classNameName="form-textarea" 
                    name="description"
                    placeholder="Подробно опишите товар, его состояние, характеристики..."
                    maxlength="1000"
                    required
                ></textarea>
                <div classNameName="char-counter">
                    <span classNameName="current">0</span> / 1000
                </div>
                <div classNameName="form-hint">
                    Чем подробнее описание, тем больше шансов продать товар
                </div>
            </div>

            <div classNameName="form-group">
                <label classNameName="form-label">
                    Начальная цена <span classNameName="required">*</span>
                </label>
                <div classNameName="input-group">
                    <Input 
                        type="number" 
                        classNameName="form-input with-prefix" 
                        name="price"
                        placeholder="5000"
                        min="1"
                        step="100"
                        required
                    />
                    <span classNameName="input-prefix">₽</span>
                </div>
                <div classNameName="form-hint">
                    Укажите минимальную цену, с которой начнутся торги
                </div>
            </div>

            <div classNameName="form-group">
                <label classNameName="form-label">
                    URL изображения
                </label>
                <Input 
                    type="url" 
                    classNameName="form-input" 
                    name="imageUrl"
                    placeholder="https://example.com/image.jpg"
                />
                <div classNameName="form-hint">
                    Вставьте ссылку на изображение товара (опционально)
                </div>
                <div classNameName="image-preview" id="image-preview">
                    <img src="" alt="Предпросмотр"/>
                </div>
            </div>

            <div classNameName="form-actions">
                <a href="/" classNameName="btn-cancel">Отмена</a>
                <button type="submit" classNameName="btn-submit">Создать товар</button>
            </div>
        </form>
    </div>

        </div>
    )
}

export default CreateItem