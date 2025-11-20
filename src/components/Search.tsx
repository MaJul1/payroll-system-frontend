import { useState } from "react";
import { Button, Form, InputGroup } from "react-bootstrap";

interface Props {
  placeholder?: string;
  onSearch?: (e: string) => void;
  searchIcon?: boolean;
  value?: string;
}

const Search = ({ placeholder, onSearch, searchIcon, value }: Props) => {
  const [text, setText] = useState(value || "");
  const searchButtonContent = searchIcon ? (
    <i className="bi bi-search"></i>
  ) : (
    "Search"
  );

  const handleOnKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearchButtonClick();
    }
  }

  const handleSearchButtonClick = () => {
    if (onSearch) onSearch(text);
  };

  return (
    <InputGroup className="mb-3">
      <Form.Control
        placeholder={placeholder}
        aria-label="Recipient's username"
        aria-describedby="basic-addon2"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleOnKeyDown}
      />
      <Button
        variant="outline-secondary"
        id="button-addon2"
        onClick={handleSearchButtonClick}
      >
        {searchButtonContent}
      </Button>
    </InputGroup>
  );
};

export default Search;
