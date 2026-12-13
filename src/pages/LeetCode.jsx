import { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

export default function LeetCode() {
  const [failed, setFailed] = useState(false);

  return (
    <section className="page leetcode" id="leetcode" data-stage="LeetCode">
      <h2>LeetCode<span>.</span></h2>
      <div className="about-grid">
        <div className="bio">
          <p>I practice algorithms on LeetCode. I especially enjoy graph and dynamic programming problems, where a different way of representing the data can save time or memory.</p>
          <a className="text-link" href="https://leetcode.com/u/xorhaan/" target="_blank" rel="noreferrer">
            <SiLeetcode aria-hidden="true" /> @xorhaan <FiArrowUpRight />
          </a>
        </div>
        {!failed && (
          <img width="500" height="320" src="https://leetcard.jacoblin.cool/xorhaan?theme=light&ext=heatmap"
            alt="LeetCode statistics and activity heatmap for xorhaan"
            onError={() => setFailed(true)} />
        )}
      </div>
    </section>
  );
}
