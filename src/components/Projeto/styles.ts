import styled from "styled-components";
import { Theme } from "../../themes/dark";

export const Card = styled.div`
    border: 1px solid ${(props) => (props.theme as Theme).corDaBorda};
    padding: 16px;
`

export const LinkBotao = styled.a`
    display: inline-block;
    background-color: ${(props) => (props.theme as Theme).corDeFundoBotao};
    color: #fff;
    padding: 8px;
    text-decoration: none;
    display: inline-block;
    margin-top: 24px;
    cursor: pointer;
`


