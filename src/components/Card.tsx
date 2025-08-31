import type { PropsWithChildren } from "react"

interface ICardProps {
    imgSrc: string;
    className: string;
    position: string;
    alt: string;
}

/**
 * Компонент React, который отображает карту с дополнительным изображением и содержанием детей.
 * Изображение может быть расположено либо в верхней, либо внизу карты.
 *
 * @param реквизит -свойства для компонента карты.
 * @param props.imgsrc -Источник URL для изображения.
 * @param props.classname -Дополнительные классы CSS, чтобы применить к изображению.
 * @param props.position -положение изображения, либо «верх», либо «внизу».
 * @param props.alt -Alt Text для изображения.
 * @param children -содержание, которое будет оформлено внутри корпуса карты.
 * @returns Элемент TSX, представляющий карту.
 */
const Card = ({ children, ...props }: PropsWithChildren<ICardProps>) => {

    const {imgSrc, className, position, alt} = props;

    return (
        <div className="card mb-4">
            {position == 'top' ? <img src={imgSrc} className={className + position} alt={alt}></img> : null}
            <div className="card-body">
                {children}
            </div>
            {position == 'bottom' ? <img src={imgSrc} className={className + position} alt={alt}></img> : null}
        </div>
    )
}

export default Card
