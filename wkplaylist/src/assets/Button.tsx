import '../pages/styles/buttons.css'

export type ButtonProps = {
    title: string;
    onClick: () => void;
    text: string;
};

export function ButtonA(props: ButtonProps) {
    return (
        <button className='ButtonA' onClick={props.onClick} title={props.title}>
            {props.text}
        </button>
    )
}