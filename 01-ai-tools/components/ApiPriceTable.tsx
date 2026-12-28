import { monthlyCost, tokens, usd, type ApiModel } from "@/lib/api-prices";
import { formatDate } from "@/lib/format";

export function ApiPriceTable({ models }: { models: ApiModel[] }) {
  return (
    <div className="table-scroll">
      <table className="catalog price-table">
        <thead>
          <tr>
            <th>Model</th>
            <th>Input / 1M</th>
            <th>Output / 1M</th>
            <th>Cached input / 1M</th>
            <th>Context</th>
            <th>Example month</th>
          </tr>
        </thead>
        <tbody>
          {models.map((m) => (
            <tr key={m.id}>
              <td data-label="Model">
                {m.source ? (
                  <a href={m.source} rel="nofollow noopener" target="_blank">
                    {m.id}
                  </a>
                ) : (
                  m.id
                )}
                {m.retires ? <span className="retires">retires {formatDate(m.retires)}</span> : null}
              </td>
              <td data-label="Input / 1M">{usd(m.input)}</td>
              <td data-label="Output / 1M">{usd(m.output)}</td>
              <td data-label="Cached input">{usd(m.cached)}</td>
              <td data-label="Context">{tokens(m.context)}</td>
              <td data-label="Example month">${Math.round(monthlyCost(m)).toLocaleString("en-US")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PriceNote({ updatedOn }: { updatedOn: string }) {
  return (
    <p className="price-note">
      Prices in US dollars per million tokens, last changed here on <time dateTime={updatedOn}>{formatDate(updatedOn)}</time>.
      &ldquo;Example month&rdquo; is 1,000 requests a day with 2,000 input and 500 output tokens each, over 30 days,
      without caching or batch discounts. Data from the{" "}
      <a href="https://github.com/BerriAI/litellm/blob/main/model_prices_and_context_window.json" rel="noopener" target="_blank">
        LiteLLM open price list
      </a>{" "}
      (MIT licence, © Berri AI); model names link to the provider&rsquo;s own page. Confirm there before you budget.
    </p>
  );
}
