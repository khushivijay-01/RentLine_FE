import { FEATURE_SCREENS } from '../../constants/features';

type FeaturePageProps = {
  screen: keyof typeof FEATURE_SCREENS;
};

const FeaturePage = ({ screen }: FeaturePageProps): JSX.Element => {
  const feature = FEATURE_SCREENS[screen];

  return (
    <section className="card">
      <h1>{feature.title}</h1>
      <p className="subheader">{feature.summary}</p>
      <table>
        <thead>
          <tr>
            {feature.columns.map(column => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={feature.columns.length}>{feature.empty}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};

export default FeaturePage;
