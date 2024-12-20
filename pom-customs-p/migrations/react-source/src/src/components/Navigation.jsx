import React, { useState } from 'react';
import OceanAMS from './OceanAMS';
import ISF from './ISF';
import T86 from './T86';
import MerchantList from './MerchantList';
import OrganizationRelationship from './OrganizationRelationship';
import ProductList from './ProductList';
import ComboProduct from '../pages/ComboProduct';
import QuoteOrder from '../pages/QuoteOrder';
import InternationalQuote from '../pages/InternationalQuote';
import DomesticQuote from '../pages/DomesticQuote';
import BookShipment from '../pages/BookShipment';
import InternationalShipment from '../pages/InternationalShipment';
import CreateInternationalShipment from '../pages/CreateInternationalShipment';
import ShipmentDetail from '../pages/ShipmentDetail';
import Ports from '../pages/Ports';
import Bill from '../pages/Bill';
import BillsReceivable from '../pages/BillsReceivable';
import ApplyBill from '../pages/ApplyBill';
import DomesticShipment from '../pages/DomesticShipment';
import Project from '../pages/Project';
import CreateProject from '../pages/CreateProject';
import CreateNewProject from '../pages/CreateNewProject';
import ProjectList from '../pages/ProjectList';
import ProjectDetail from '../pages/ProjectDetail';
import CustomsExportDeclaration from '../pages/CustomsExportDeclaration';
import CreateCustomsExportDeclaration from '../pages/CreateCustomsExportDeclaration';
import CustomsExportDeclarationDetail from '../pages/CustomsExportDeclarationDetail';
import Carrier from '../pages/Carrier';

const Navigation = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [activeThirdMenu, setActiveThirdMenu] = useState(null);
  const [selectedModule, setSelectedModule] = useState('Foundation');
  const [selectedContent, setSelectedContent] = useState(null);
  const [navigationParams, setNavigationParams] = useState(null);

  const menuData = {
    'Order Management': [
      { title: 'Sales Order' },
      { title: 'Purchase Order' },
      { title: 'Delivery Order' },
      { title: 'Work Order' },
      { title: 'Return Order' },
      { title: 'Transfer Inventory' }
    ],
    'Shipment': [
      { title: 'Quote order' },
      { title: 'International Quote' },
      { title: 'Book Shipment' },
      { title: 'Schedule' },
      { title: 'Tracking' }
    ],
    'Customs house': [
      { 
        title: 'US',
        subMenu: [
          { 
            title: 'AMS',
            thirdMenu: [
              { title: 'Ocean AMS' }
            ]
          },
          { title: 'ISF' },
          { title: 'T86' }
        ]
      },
      { 
        title: 'China',
        subMenu: [
          { title: 'Customs Export Declaration' }
        ]
      }
    ],
    'Foundation': [
      { 
        title: 'Organization',
        subMenu: [
          { title: 'Merchant' },
          { title: 'Supplier' },
          { title: 'Relationship' }
        ]
      },
      { 
        title: 'Product',
        subMenu: [
          { title: 'Single Product' },
          { title: 'Combo Product' }
        ]
      },
      { title: 'Inventory' },
      { title: 'Carrier' },
      { title: 'Location' },
      { title: 'Ports' },
      { title: 'Financial expenses' }
    ],
    'Accounting': [
      { title: 'Bills receivable' },
      { title: 'Invoice' }
    ],
    'Project': [
      { title: 'Create Project' },
      { title: 'My Project' }
    ],
    'Admin': [
      { title: 'Order Dispatch Routing' },
      { title: 'Mapping' },
      { title: 'Automation' }
    ]
  };

  React.useEffect(() => {
    const moduleSelect = document.querySelector('.module-selector select');
    if (moduleSelect) {
      moduleSelect.addEventListener('change', (e) => {
        setSelectedModule(e.target.value);
        setActiveMenu(null);
        setActiveSubMenu(null);
        setActiveThirdMenu(null);
      });
    }
  }, []);

  const toggleMenu = (index) => {
    setActiveMenu(activeMenu === index ? null : index);
    setActiveSubMenu(null);
    setActiveThirdMenu(null);
  };

  const toggleSubMenu = (menuIndex, subIndex, title) => {
    const key = `${menuIndex}-${subIndex}`;
    if (title === 'AMS') {
      setActiveSubMenu(key);
    } else {
      setActiveSubMenu(activeSubMenu === key ? null : key);
    }
    setActiveThirdMenu(null);
    if (title === 'ISF') {
      setSelectedContent('ISF');
    } else if (title === 'T86') {
      setSelectedContent('T86');
    } else {
      setSelectedContent(null);
    }
  };

  const toggleThirdMenu = (menuIndex, subIndex, thirdIndex, title) => {
    const key = `${menuIndex}-${subIndex}-${thirdIndex}`;
    setActiveThirdMenu(activeThirdMenu === key ? null : key);
    if (title === 'Ocean AMS') {
      setSelectedContent('Ocean AMS');
    } else {
      setSelectedContent(null);
    }
  };

  const handleMenuClick = (menuTitle) => {
    if (menuTitle === 'Merchant') {
      setSelectedContent('Merchant');
    } else if (menuTitle === 'Supplier') {
      setSelectedContent('Supplier');
    } else if (menuTitle === 'Relationship') {
      setSelectedContent('Relationship');
    } else if (menuTitle === 'Single Product') {
      setSelectedContent('ProductList');
    } else if (menuTitle === 'Combo Product') {
      setSelectedContent('ComboProduct');
    } else if (menuTitle === 'Quote order') {
      setSelectedContent('QuoteOrder');
    } else if (menuTitle === 'International Quote') {
      setSelectedContent('InternationalQuote');
    } else if (menuTitle === 'Book Shipment') {
      setSelectedContent('BookShipment');
    } else if (menuTitle === 'International') {
      setSelectedContent('InternationalShipment');
    } else if (menuTitle === 'Domestic') {
      setSelectedContent('DomesticShipment');
    } else if (menuTitle === 'Ports') {
      setSelectedContent('Ports');
    } else if (menuTitle === 'Carrier') {
      setSelectedContent('Carrier');
    } else if (menuTitle === 'Invoice') {
      setSelectedContent('Bill');
    } else if (menuTitle === 'Bills receivable') {
      setSelectedContent('BillsReceivable');
    } else if (menuTitle === 'Apply Bill') {
      setSelectedContent('ApplyBill');
    } else if (menuTitle === 'Create Project') {
      setSelectedContent('Project');
    } else if (menuTitle === 'My Project') {
      setSelectedContent('ProjectList');
    } else if (menuTitle === 'Customs Export Declaration') {
      setSelectedContent('CustomsExportDeclaration');
    }
  };

  const handleNavigate = (content, params) => {
    setSelectedContent(content);
    if (params) {
      setNavigationParams(params);
    }
  };

  return (
    <div className="nav-container">
      <div className="nav-menu">
        {menuData[selectedModule]?.map((item, index) => (
          <div key={index} className="menu-group">
            <div 
              className={`menu-item ${activeMenu === index ? 'active' : ''}`}
              onClick={() => {
                toggleMenu(index);
                handleMenuClick(item.title);
              }}
            >
              <span>{item.title}</span>
              {item.subMenu && (
                <span className="expand-icon">
                  {activeMenu === index ? '-' : '+'}
                </span>
              )}
            </div>
            {activeMenu === index && item.subMenu && (
              <div className="submenu">
                {item.subMenu.map((subItem, subIndex) => (
                  <div key={subIndex}>
                    <div 
                      className={`menu-item sub-item ${activeSubMenu === `${index}-${subIndex}` ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (subItem.title === 'AMS') {
                          toggleSubMenu(index, subIndex, subItem.title);
                        } else if (subItem.title === 'T86') {
                          setSelectedContent('T86');
                          e.preventDefault();
                        } else {
                          toggleSubMenu(index, subIndex, subItem.title);
                        }
                      }}
                    >
                      <span>{subItem.title}</span>
                      {subItem.thirdMenu && (
                        <span className="expand-icon">
                          {activeSubMenu === `${index}-${subIndex}` ? '-' : '+'}
                        </span>
                      )}
                    </div>
                    {activeSubMenu === `${index}-${subIndex}` && subItem.thirdMenu && (
                      <div className="submenu third-level">
                        {subItem.thirdMenu.map((thirdItem, thirdIndex) => (
                          <div key={thirdIndex}>
                            <div 
                              className={`menu-item sub-item ${activeThirdMenu === `${index}-${subIndex}-${thirdIndex}` ? 'active' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleThirdMenu(index, subIndex, thirdIndex, thirdItem.title);
                              }}
                            >
                              <span>{thirdItem.title}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="main-content">
        {selectedContent === 'Ocean AMS' && <OceanAMS />}
        {selectedContent === 'ISF' && <ISF />}
        {selectedContent === 'T86' && <T86 />}
        {selectedContent === 'Merchant' && <MerchantList activeTab="merchant" />}
        {selectedContent === 'Supplier' && <MerchantList activeTab="supplier" />}
        {selectedContent === 'Relationship' && <OrganizationRelationship />}
        {selectedContent === 'ProductList' && <ProductList />}
        {selectedContent === 'ComboProduct' && <ComboProduct />}
        {selectedContent === 'QuoteOrder' && <QuoteOrder onNavigate={handleNavigate} />}
        {selectedContent === 'InternationalQuote' && (
          <InternationalQuote onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'DomesticQuote' && <DomesticQuote onNavigate={handleNavigate} />}
        {selectedContent === 'BookShipment' && (
          <BookShipment onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'InternationalShipment' && (
          <InternationalShipment onNavigate={(content, params) => {
            setSelectedContent(content);
            if (params) {
              setNavigationParams(params);
            }
          }} />
        )}
        {selectedContent === 'CreateInternationalShipment' && (
          <CreateInternationalShipment onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'ShipmentDetail' && (
          <ShipmentDetail 
            onNavigate={(content) => setSelectedContent(content)}
            shipmentId={navigationParams?.shipmentId}
          />
        )}
        {selectedContent === 'Ports' && <Ports />}
        {selectedContent === 'Carrier' && <Carrier />}
        {selectedContent === 'Bill' && <Bill onNavigate={(content) => setSelectedContent(content)} />}
        {selectedContent === 'BillsReceivable' && <BillsReceivable onNavigate={(content) => setSelectedContent(content)} />}
        {selectedContent === 'ApplyBill' && <ApplyBill onNavigate={(content) => setSelectedContent(content)} />}
        {selectedContent === 'DomesticShipment' && (
          <DomesticShipment onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'Project' && (
          <Project onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'CreateProject' && (
          <CreateProject onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'CreateNewProject' && (
          <CreateNewProject onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'ProjectList' && (
          <ProjectList onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'ProjectDetail' && (
          <ProjectDetail onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'CustomsExportDeclaration' && (
          <CustomsExportDeclaration onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'CreateCustomsExportDeclaration' && (
          <CreateCustomsExportDeclaration onNavigate={(content) => setSelectedContent(content)} />
        )}
        {selectedContent === 'CustomsExportDeclarationDetail' && (
          <CustomsExportDeclarationDetail onNavigate={(content) => setSelectedContent(content)} />
        )}
      </div>
    </div>
  );
};

export default Navigation; 