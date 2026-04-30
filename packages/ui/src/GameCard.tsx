import type { PropsWithChildren } from "react";

export interface GameCardProps {
  title: string;
  subtitle?: string;
}

export function GameCard(props: PropsWithChildren<GameCardProps>) {
  return (
    <section style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
      <h3 style={{ margin: 0 }}>{props.title}</h3>
      {props.subtitle ? <p>{props.subtitle}</p> : null}
      <div>{props.children}</div>
    </section>
  );
}
