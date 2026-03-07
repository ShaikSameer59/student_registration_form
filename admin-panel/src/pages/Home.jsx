/**
 * @name Hotel Room Booking System
 * @author Md. Samiur Rahman (Mukul)
 * @description Hotel Room Booking and Management System Software ~ Developed By Md. Samiur Rahman (Mukul)
 * @copyright ©2023 ― Md. Samiur Rahman (Mukul). All rights reserved.
 * @version v0.0.1
 *
 */

import { SmileOutlined } from '@ant-design/icons';
import { Button, Result, Space } from 'antd';
import React from 'react';
import { Link } from 'react-router-dom';
import { getSessionUser, getSessionToken } from '../utils/authentication';

function Home() {
  window.document.title = 'Beach Resort — Home';
  const user = getSessionUser();
  const token = getSessionToken();

  return (
    <div className='h-screen flex flex-col items-center justify-center'>
      <Result
        title={(
          <h2 className='text-lg font-text-font font-medium md:text-3xl'>
            Welcome to Beach Resort Admin Panel!
          </h2>
        )}
        icon={<SmileOutlined />}
        extra={(
          <Space>
            {user && token ? (
              <Link to='/main/dashboard'>
                <Button
                  type='primary'
                  shape='round'
                  size='large'
                >
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <Link to='/auth/login'>
                <Button
                  type='primary'
                  shape='round'
                  size='large'
                >
                  Login Here
                </Button>
              </Link>
            )}
          </Space>
        )}
      />
    </div>
  );
}

export default Home;
