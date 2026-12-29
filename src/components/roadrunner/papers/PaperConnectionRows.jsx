import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function PaperConnectionRows({ issues }) {
  const { t } = useRoadrunnerLanguage();
  const [limit, setLimit] = useState(8);
  return <>
    <ol className="rr-paper-checks">
      {issues.slice(0, limit).map((issue) => <li key={issue.id}>
        <strong>{issue.title}</strong><p>{t(issue.detail)}</p>
        <Link to={issue.to}>{t(issue.action)} <span aria-hidden="true">→</span></Link>
      </li>)}
    </ol>
    {issues.length > limit ? <button className="rr-paper-more" type="button" onClick={() => setLimit((value) => value + 8)}>{t('Show more checks')} · {issues.length - limit}</button> : null}
  </>;
}