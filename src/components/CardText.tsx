import React from "react";

interface ICardTextProps {
  title: string;
  text: string;
  children?: React.ReactNode;
}

/**
 * Функциональный компонент React, который отображает раздел текста карты с заголовком и текстовым контентом.
 *
 * @param название -заголовок, который будет отображаться в карте
 * @param Text -Основной текстовый контент, который будет отображаться на карте
 * @param Children -Необязательные детские элементы, которые будут отображаться ниже текста
 * @returns элемент Div, содержащий заголовок карты, текст и любые детские элементы
 */
const CardText: React.FC<ICardTextProps> = ({ title, text, children }) => (
  <div>
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{text}</p>
    {children}
  </div>
);

export default CardText;
