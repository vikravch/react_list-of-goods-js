import 'bulma/css/bulma.css';
import './App.scss';
import { useState } from 'react';
import cn from 'classnames';

export const goodsFromServer = [
  'Dumplings',
  'Carrot',
  'Eggs',
  'Ice cream',
  'Apple',
  'Bread',
  'Fish',
  'Honey',
  'Jam',
  'Garlic',
];

function sortGoods(goods, sortBy) {
  const resArray = [...goods];

  resArray.sort((good1, good2) => {
    switch (sortBy) {
      case 'Sort alphabetically':
        return good1.localeCompare(good2);
      case 'Sort by length':
        return good1.length - good2.length;
      default:
        return 0;
    }
  });

  return resArray;
}

export const App = () => {
  const [sortBy, setSortBy] = useState('');
  const [isReverse, setIsReverse] = useState(false);
  const goodsForList = sortGoods(goodsFromServer, sortBy);

  if (isReverse) {
    goodsForList.reverse();
  }

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={cn(
            { 'is-light': sortBy !== 'Sort alphabetically' },
            'button',
            'is-info',
          )}
          onClick={() => {
            setSortBy('Sort alphabetically');
          }}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={cn(
            { 'is-light': sortBy !== 'Sort by length' },
            'button',
            'is-success',
          )}
          onClick={() => {
            setSortBy('Sort by length');
          }}
        >
          Sort by length
        </button>

        <button
          type="button"
          className={cn({ 'is-light': !isReverse }, 'button', 'is-warning')}
          onClick={() => {
            setIsReverse(oldValue => !oldValue);
          }}
        >
          Reverse
        </button>
        {(sortBy !== '' || isReverse) && (
          <button
            type="button"
            className="button is-danger is-light"
            onClick={() => {
              setSortBy('');
              setIsReverse(false);
            }}
          >
            Reset
          </button>
        )}
      </div>

      <ul>
        {goodsForList.map(good => (
          <li data-cy="Good" key={good}>
            {good}
          </li>
        ))}
      </ul>
    </div>
  );
};
