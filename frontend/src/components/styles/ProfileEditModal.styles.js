import styled from "styled-components";

// Overlay & Modal
export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const ModalContent = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  width: 450px;
  max-width: 95%;
  max-height: 90vh;       
  display: flex;
  flex-direction: column;
  box-shadow: 0px 4px 10px rgba(0,0,0,0.2);
`;

export const ModalHeader = styled.h2`
  margin-bottom: 16px;
  font-size: 20px;
  font-weight: bold;
  text-align: center;
`;
export const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;       
  flex: 1;                
  padding-bottom: 80px;  
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
  flex-shrink: 0;          
`;

export const Button = styled.button`
  padding: 8px 14px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  background: ${(props) => (props.$secondary ? "#ccc" : "#007bff")};
  color: ${(props) => (props.$secondary ? "#000" : "#fff")};
  transition: 0.2s;

  &:hover {
    background: ${(props) => (props.$secondary ? "#bbb" : "#0056b3")};
  }
`;

export const Input = styled.input`
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
`;

export const Textarea = styled.textarea`
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
  min-height: 60px;
`;

export const Label = styled.label`
  font-weight: bold;
  margin-top: 8px;
`;

// Picture input & preview
export const FileInput = styled.input`
  margin-top: 6px;
`;

export const PicturePreview = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 8px;
  border: 2px solid #007bff;
`;

// Badge system
export const BadgeList = styled.div`
  display: flex;
  flex-wrap: wrap;      
  gap: 8px;
  margin-top: 6px;
`;

export const BadgeItem = styled.div`
  background: ${(props) => props.color || "#f0f0f0"};
  color: #000;
  padding: 6px 10px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  font-size: 13px;
  font-weight: 500;
`;

export const RemoveButton = styled.button`
  margin-left: 6px;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: #ff4d4d;

  &:hover {
    color: #d93636;
  }
`;
