import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import pages, { indexable } from 'virtual:search-pages';
import { updateHead } from '../app/searchMetadata';

export default function SearchHead() {
  const { pathname } = useLocation();
  useEffect(() => {
    updateHead(document.head, pages[pathname], indexable);
  }, [pathname]);
  return null;
}
