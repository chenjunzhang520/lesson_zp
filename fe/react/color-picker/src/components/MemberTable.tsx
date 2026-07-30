import * as React from 'react';
import { type MemberEntity } from '../model/member';
import { getMemberCollection } from '../api/memberApi';

const MemberRow = (props: {member: MemberEntity}) => {
  const {member} = props;
  return (
    <tr>
        <td>
            <img src={member.avatar_url} style={{maxWidth: '10rem'}} />
        </td>
        <td>
            <span>{member.id}</span>
        </td>
        <td>
            <span>{member.login}</span>
        </td>
    </tr>
  )
}

const MemberTable: React.FC = () => {
  const [memberCollection, setMemberCollection] = React.useState<MemberEntity[]>([
  ]);
  React.useEffect(() => {
    // 挂载后请求接口，不会影响组建的渲染
    (async () => {
        const collection = await getMemberCollection();
        setMemberCollection(collection);
    })();
  },[])
  return (
    <>
      <table>
        <thead>
            <tr>
                <th>Avatar</th>
                <th>ID</th>
                <th>Name</th>
            </tr>
        </thead>
        <tbody>
            {
                memberCollection.map((member: MemberEntity) => (
                    <MemberRow key={member.id} member={member}/>
                ))
            }
        </tbody>
      </table>
    </>
  )
}

export default MemberTable;
