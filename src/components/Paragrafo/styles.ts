import { styled } from 'styled-components';
import { Props } from '.';
import { Theme } from '../../themes/dark';


export const P = styled.p<Props>`
    font-size: ${(props) => (props.fontSize ? `${props.fontSize}px` : '16px')};
    color: ${(props) => (props.tipo === 'principal' ? 
        (props.theme as Theme).corPrincipal : 
        (props.theme as Theme).corSecundaria)};
`