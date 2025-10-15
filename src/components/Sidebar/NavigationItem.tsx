import "../../../node_modules/bootstrap-icons/font/bootstrap-icons.css";
import "./NavigationItem.css";

interface Props {
  active?: boolean;
  name: string;
  icon: string;
  onClick?: () => void;
}

const NavigationItem = (props: Props) => {
  let activeClassName = "text-body-emphasis";
  let iconName = "me-2 bi bi-" + props.icon; 

  if (props.active) {
    activeClassName = "text-white bg-primary";
  }

  return (
    <>
      <a onClick={props.onClick}
        className={
          "navigationItem d-flex align-items-center pt-1 pb-1 ps-2 rounded text-decoration-none mb-1 " +
          activeClassName
        }
      >
        <i className={iconName}></i>
        <p className="m-0">{props.name}</p>
      </a>
    </>
  );
};

export default NavigationItem;
