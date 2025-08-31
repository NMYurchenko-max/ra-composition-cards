interface ICardLink {
  link: string;
  text: string;
}

/**
 * Отправляет кнопку ссылки с предоставленным текстом и URL.
 *
 *@param реквизит -свойства для компонента Cardlink.
 *@param props.link -URL для перемещения, когда ссылка нажимается.
 *@param props.text -текст для отображения внутри кнопки ссылки.
 *@returns Элемент TSX, представляющий кнопку ссылки.
 */
const CardLink = (props: ICardLink) => {
  return (
    <a href={props.link} className="btn btn-primary">
      {props.text}
    </a>
  );
};

export default CardLink;
