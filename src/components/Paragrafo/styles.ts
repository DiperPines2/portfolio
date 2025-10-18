import { styled } from 'styled-components';
import { Props } from '.';

export const P = styled.p<Props>`
    font-size: ${(props) => (props.fontSize ? `${props.fontSize}px` : '16px')};
    color: ${(props) => (props.tipo === 'principal' ? '#282A35' : '#949494')};
`