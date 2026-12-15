const apis = [1, 2, 3, 4, 5, 6, 7, 8];

export function Cascade() {
  return (
    <figure className="cascade">
      <figcaption>
        A hit stops at the cache. A miss walks the cascade and stops when an
        API answers.
      </figcaption>
      <ol>
        <li className="is-cache">
          <span>Cache</span>
        </li>
        {apis.map((index) => (
          <li key={index}>
            <span>Paid API {index}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
