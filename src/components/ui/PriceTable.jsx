// Label on the left, price on the right. Used wherever the site lists prices.
export default function PriceTable({ rows, className = "" }) {
  return (
    <table className={`w-full text-sm ${className}`}>
      <tbody className="divide-y divide-gray-200 border-y border-gray-200">
        {rows.map(([label, price]) => (
          <tr key={label}>
            <th scope="row" className="py-3 text-left font-normal text-gray-600">{label}</th>
            <td className="py-3 text-right font-medium text-gray-900">{price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
